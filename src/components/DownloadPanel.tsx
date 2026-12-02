"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { download } from "@/content/site";

type Device = "android" | "ios" | "desktop";

function detectDevice(): Device {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  // iPadOS reports itself as a Mac, so also check for a touch screen.
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}

const noSubscribe = () => () => {};

/** The visitor's device, or null on the server and during hydration. */
function useDevice(): Device | null {
  return useSyncExternalStore(noSubscribe, detectDevice, () => null);
}

const ariaLabel = `Download TactileLens APK for Android, ${download.size}`;
const meta = `Version ${download.version} · ${download.size} · ${download.minAndroid} · Wi-Fi recommended`;

/** The download button, plus a note and QR code on desktop. */
export function DownloadAction() {
  const device = useDevice();

  return (
    <div className="download-action">
      {device === "ios" ? (
        <>
          <button type="button" className="button button-download" disabled>
            {download.iosButton}
          </button>
          <p className="download-meta">{download.iosNote}</p>
        </>
      ) : (
        <>
          <a href={download.href} className="button button-download" aria-label={ariaLabel}>
            <Download size={22} strokeWidth={2.25} aria-hidden="true" />
            {download.buttonLabel}
          </a>
          <p className="download-meta">{meta}</p>
        </>
      )}

      <a href={download.releasesUrl} className="download-releases">
        {download.releasesLabel}
        <ExternalLink size={16} aria-hidden="true" />
      </a>

      {device === "desktop" && (
        <div className="download-desktop">
          <QRCodeSVG
            value={`${window.location.origin}${window.location.pathname}#download`}
            size={132}
            bgColor="#ffffff"
            fgColor="#10213d"
            marginSize={2}
            title="QR code to open this page on your phone"
            className="download-qr"
          />
          <p>{download.desktopNote}</p>
        </div>
      )}
    </div>
  );
}

/** The SHA-256 in a monospace box, with a copy button. */
export function Checksum({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the text can still be selected by hand.
    }
  }

  return (
    <div className="checksum">
      <p className="checksum-label">
        {download.checksumLabel}
      </p>
      <div className="checksum-box">
        <code>{value}</code>
        <button type="button" className="checksum-copy" onClick={copy}>
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="checksum-help">{download.checksumHelp}</p>
      <p className="visually-hidden" aria-live="polite">
        {copied ? "Checksum copied" : ""}
      </p>
    </div>
  );
}
