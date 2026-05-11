"use client";

import { useState } from "react";
import Link from "next/link";
import { designSystem as ds } from "@/lib/design-system";

const CONNECT_INPUT_CLASS = "connect-store-input-field";

export default function ConnectPage() {
  const [continueHovered, setContinueHovered] = useState(false);
  const [backHovered, setBackHovered] = useState(false);

  const nav = ds.components.nav;
  const ghost = ds.components.button.ghost;
  const primary = ds.components.button.primary;
  const input = ds.components.input;

  return (
    <>
      <style>{`
        .${CONNECT_INPUT_CLASS}::placeholder {
          color: ${input.placeholderColor};
        }
      `}</style>
      <div
        style={{
          minHeight: ds.layout.viewportMinFill,
          background: ds.colors.background.primary,
          display: "flex",
          flexDirection: "column",
          fontFamily: ds.typography.fontFamily,
        }}
      >
        <nav
          style={{
            position: "fixed",
            top: ds.spacing.none,
            left: ds.spacing.none,
            right: ds.spacing.none,
            zIndex: ds.layers.nav,
            height: ds.spacing.navHeight,
            background: nav.background,
            borderBottom: nav.borderBottom,
            padding: nav.padding,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: ds.sizes.inlineGap,
            }}
          >
            <span
              style={{
                width: ds.sizes.brandMark,
                height: ds.sizes.brandMark,
                borderRadius: ds.borderRadius.full,
                background: ds.colors.brand.primary,
                flexShrink: ds.sizes.flexNoShrink,
              }}
              aria-hidden
            />
            <span
              style={{
                fontSize: ds.typography.fontSize.base,
                fontWeight: ds.typography.fontWeight.medium,
                color: ds.colors.text.primary,
                letterSpacing: ds.typography.letterSpacing.normal,
              }}
            >
              MerchantPulse
            </span>
          </div>

          <Link
            href="/"
            aria-label="Back to home"
            onMouseEnter={() => setBackHovered(true)}
            onMouseLeave={() => setBackHovered(false)}
            style={{
              cursor: "pointer",
              outline: ds.effects.outlineNone,
              border: ghost.border,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: backHovered ? ds.colors.background.overlay : ghost.background,
              borderRadius: ghost.borderRadius,
              padding: ghost.padding,
              fontSize: ghost.fontSize,
              color: backHovered ? ds.colors.text.secondary : ghost.color,
              transition: "background 0.15s ease, color 0.15s ease",
            }}
            onFocus={(e) => {
              e.currentTarget.style.outline = ds.effects.outlineNone;
            }}
          >
            ←
          </Link>
        </nav>

        <main
          style={{
            flex: ds.sizes.flexGrowthFill,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: ds.spacing.navHeight,
            paddingBottom: ds.spacing.pagePadding,
            paddingLeft: ds.spacing.pagePadding,
            paddingRight: ds.spacing.pagePadding,
          }}
        >
          <div
            style={{
              width: ds.layout.fullWidthStretch,
              maxWidth: "400px",
              marginLeft: ds.layout.marginHorizontalAuto,
              marginRight: ds.layout.marginHorizontalAuto,
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: ds.sizes.inlineGap,
                marginBottom: ds.spacing.stackMd,
              }}
              aria-hidden
            >
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: ds.borderRadius.full,
                    background:
                      i === 0
                        ? ds.colors.brand.primary
                        : ds.colors.text.muted,
                  }}
                />
              ))}
            </div>

            <p
              style={{
                fontSize: ds.typography.fontSize.xs,
                color: ds.colors.brand.tagText,
                fontWeight: ds.typography.fontWeight.medium,
                letterSpacing: ds.typography.letterSpacing.wide,
                marginBottom: ds.spacing.stackMd,
              }}
            >
              Step 1 of 3
            </p>

            <h1
              style={{
                fontSize: ds.typography.fontSize["2xl"],
                fontWeight: ds.typography.fontWeight.semibold,
                color: ds.colors.text.primary,
                lineHeight: ds.typography.lineHeight.tight,
                marginBottom: ds.spacing.stackMd,
              }}
            >
              What&apos;s your store URL?
            </h1>

            <p
              style={{
                fontSize: ds.typography.fontSize.sm,
                color: ds.colors.text.muted,
                lineHeight: ds.typography.lineHeight.normal,
                marginBottom: ds.spacing.sectionGap,
              }}
            >
              We&apos;ll use this to connect securely via Shopify OAuth
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: input.background,
                border: input.border,
                borderRadius: input.borderRadius,
                marginBottom: ds.spacing.stackMd,
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  paddingLeft: "12px",
                  fontSize: ds.typography.fontSize.lg,
                  lineHeight: 1,
                  flexShrink: ds.sizes.flexNoShrink,
                }}
                aria-hidden
              >
                🏪
              </span>
              <input
                type="text"
                name="shop"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="yourstore"
                className={CONNECT_INPUT_CLASS}
                style={{
                  flex: ds.sizes.flexGrowthFill,
                  minWidth: ds.spacing.none,
                  border: ds.effects.borderNone,
                  outline: ds.effects.outlineNone,
                  background: "transparent",
                  color: input.color,
                  fontSize: input.fontSize,
                  padding: "13px 8px 13px 8px",
                  fontFamily: ds.typography.fontFamily,
                }}
              />
              <span
                style={{
                  paddingRight: "16px",
                  paddingLeft: ds.spacing.none,
                  fontSize: input.fontSize,
                  color: ds.colors.text.tertiary,
                  flexShrink: ds.sizes.flexNoShrink,
                  whiteSpace: "nowrap",
                }}
              >
                .myshopify.com
              </span>
            </div>

            <p
              style={{
                fontSize: ds.typography.fontSize.xs,
                color: ds.colors.text.muted,
                textAlign: "left",
                marginBottom: ds.spacing.sectionGap,
                lineHeight: ds.typography.lineHeight.normal,
              }}
            >
              e.g. &quot;my-candle-shop&quot; or &quot;kennethscollection&quot;
            </p>

            <button
              type="button"
              onClick={() => {
                console.log("Continue from connect");
              }}
              onMouseEnter={() => setContinueHovered(true)}
              onMouseLeave={() => setContinueHovered(false)}
              style={{
                width: ds.layout.fullWidthStretch,
                cursor: "pointer",
                border: ds.effects.borderNone,
                outline: ds.effects.outlineNone,
                background: continueHovered
                  ? primary.hoverBackground
                  : primary.background,
                color: primary.color,
                borderRadius: primary.borderRadius,
                padding: primary.padding,
                fontSize: primary.fontSize,
                fontWeight: primary.fontWeight,
                transition: primary.transition,
                transform: continueHovered ? primary.hoverTransform : undefined,
              }}
            >
              Continue →
            </button>

            <p
              style={{
                marginTop: ds.spacing.stackMd,
                fontSize: ds.typography.fontSize.xs,
                color: ds.colors.text.muted,
                textAlign: "center",
                lineHeight: ds.typography.lineHeight.normal,
              }}
            >
              🔒 We never store your password
            </p>
          </div>
        </main>
      </div>
    </>
  );
}
