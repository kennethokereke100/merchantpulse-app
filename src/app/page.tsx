"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { designSystem as ds } from "@/lib/design-system";

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);
  const [demoHovered, setDemoHovered] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [modalCtaHovered, setModalCtaHovered] = useState(false);
  const [modalCloseHovered, setModalCloseHovered] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDemoOpen(false);
    };
    if (isDemoOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isDemoOpen]);

  const ghost = ds.components.button.ghost;
  const nav = ds.components.nav;
  const primary = ds.components.button.primary;
  const demo = ds.components.button.demo;

  const ctaBaseStyle = {
    background: primary.background,
    color: primary.color,
    borderRadius: primary.borderRadius,
    padding: primary.padding,
    fontSize: primary.fontSize,
    fontWeight: primary.fontWeight,
    transition: primary.transition,
  } as const;

  return (
    <div
      style={{
        minHeight: ds.layout.viewportMinFill,
        background: ds.colors.background.primary,
        display: "flex",
        flexDirection: "column",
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
          href="/sign-in"
          style={{
            cursor: "pointer",
            outline: ds.effects.outlineNone,
            border: ghost.border,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: ghost.background,
            borderRadius: ghost.borderRadius,
            padding: ghost.padding,
            fontSize: ghost.fontSize,
            color: ghost.color,
          }}
          onFocus={(e) => {
            e.currentTarget.style.outline = ds.effects.outlineNone;
          }}
        >
          Sign in
        </Link>
      </nav>

      <section
        style={{
          flex: ds.sizes.flexGrowthFill,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: ds.spacing.navHeight,
          paddingBottom: ds.spacing.none,
          paddingLeft: ds.spacing.pagePadding,
          paddingRight: ds.spacing.pagePadding,
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: ds.layout.heroInnerMaxWidth,
            marginLeft: ds.layout.marginHorizontalAuto,
            marginRight: ds.layout.marginHorizontalAuto,
            marginTop: ds.spacing.none,
            marginBottom: ds.spacing.none,
            width: ds.layout.fullWidthStretch,
          }}
        >
          <div
            style={{
              background: ds.components.tag.background,
              border: ds.components.tag.border,
              borderRadius: ds.components.tag.borderRadius,
              color: ds.components.tag.color,
              padding: ds.components.tag.padding,
              fontSize: ds.components.tag.fontSize,
              display: "inline-block",
              marginBottom: ds.spacing.pagePadding,
            }}
          >
            ✦ Powered by Shopify + Claude AI
          </div>

          <h1
            style={{
              fontSize: ds.typography.fontSize.heroClamp,
              fontWeight: ds.typography.fontWeight.semibold,
              color: ds.colors.text.primary,
              letterSpacing: ds.typography.letterSpacing.tight,
              lineHeight: ds.typography.lineHeight.tight,
              marginBottom: ds.spacing.stackMd,
              marginLeft: ds.spacing.none,
              marginRight: ds.spacing.none,
              marginTop: ds.spacing.none,
            }}
          >
            Find out what&apos;s holding your store back
          </h1>

          <p
            style={{
              fontSize: ds.typography.fontSize.lg,
              color: ds.colors.text.subheadline,
              lineHeight: ds.typography.lineHeight.relaxed,
              maxWidth: ds.layout.heroSubtextMaxWidth,
              marginTop: ds.spacing.none,
              marginLeft: ds.layout.marginHorizontalAuto,
              marginRight: ds.layout.marginHorizontalAuto,
              marginBottom: ds.spacing.heroSubtextBottom,
            }}
          >
            Connect your Shopify store and get a personalized growth action
            plan in 60 seconds. Free.
          </p>

          <div
            style={{
              display: ds.components.ctaRow.display,
              gap: ds.components.ctaRow.gap,
              justifyContent: ds.components.ctaRow.justifyContent,
              alignItems: ds.components.ctaRow.alignItems,
              flexWrap: ds.components.ctaRow.flexWrap,
              marginBottom: ds.components.ctaRow.marginBottom,
            }}
          >
            <Link
              href="/connect"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                ...ctaBaseStyle,
                display: "inline-flex",
                alignItems: "center",
                gap: ds.sizes.inlineGap,
                cursor: "pointer",
                border: ds.effects.borderNone,
                outline: ds.effects.outlineNone,
                textDecoration: "none",
                background: isHovered
                  ? primary.hoverBackground
                  : primary.background,
                transform: isHovered ? primary.hoverTransform : undefined,
              }}
              onFocus={(e) => {
                e.currentTarget.style.outline = ds.effects.outlineNone;
              }}
            >
              Analyze my store →
            </Link>

            <button
              type="button"
              onClick={() => setIsDemoOpen(true)}
              onMouseEnter={() => setDemoHovered(true)}
              onMouseLeave={() => setDemoHovered(false)}
              style={{
                background: demo.background,
                border: demoHovered ? demo.hoverBorder : demo.border,
                color: demoHovered ? demo.hoverColor : demo.color,
                fontSize: demo.fontSize,
                fontWeight: demo.fontWeight,
                borderRadius: demo.borderRadius,
                padding: demo.padding,
                cursor: demo.cursor,
                transition: demo.transition,
                outline: ds.effects.outlineNone,
              }}
              onFocus={(e) => {
                e.currentTarget.style.outline = ds.effects.outlineNone;
              }}
            >
              ▶ Watch demo
            </button>
          </div>

          <p
            style={{
              marginTop: ds.spacing.stackMd,
              fontSize: ds.typography.fontSize.sm,
              color: ds.colors.text.muted,
              marginBottom: ds.spacing.none,
              marginLeft: ds.spacing.none,
              marginRight: ds.spacing.none,
            }}
          >
            Read-only access • No credit card • 60 seconds
          </p>
        </div>
      </section>

      {isDemoOpen && (
        <div
          role="presentation"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={() => setIsDemoOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "680px",
              background: ds.colors.background.secondary,
              borderRadius: "16px",
              border: `0.5px solid ${ds.colors.border.default}`,
              boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
              padding: "24px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close demo"
              onClick={() => setIsDemoOpen(false)}
              onMouseEnter={() => setModalCloseHovered(true)}
              onMouseLeave={() => setModalCloseHovered(false)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "28px",
                height: "28px",
                borderRadius: ds.borderRadius.full,
                background: modalCloseHovered
                  ? "rgba(255,255,255,0.15)"
                  : "rgba(255,255,255,0.08)",
                border: `0.5px solid ${ds.colors.border.default}`,
                color: modalCloseHovered
                  ? ds.colors.text.primary
                  : ds.colors.text.secondary,
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.15s ease",
                outline: ds.effects.outlineNone,
              }}
            >
              ×
            </button>

            <div style={{ marginBottom: "16px" }}>
              <div
                style={{
                  fontSize: ds.typography.fontSize.lg,
                  fontWeight: ds.typography.fontWeight.medium,
                  color: ds.colors.text.primary,
                }}
              >
                MerchantPulse in action
              </div>
              <div
                style={{
                  fontSize: ds.typography.fontSize.sm,
                  color: ds.colors.text.tertiary,
                  marginTop: "2px",
                }}
              >
                See how we analyze a real Shopify store in 60 seconds
              </div>
            </div>

            <div
              style={{
                width: "100%",
                aspectRatio: "16 / 9",
                borderRadius: "12px",
                overflow: "hidden",
                background: "#000000",
                position: "relative",
                border: `0.5px solid ${ds.colors.border.subtle}`,
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, #0f1a0f 0%, #0c0c0c 50%, #0a1a14 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "rgba(74,222,128,0.15)",
                    border: "1.5px solid rgba(74,222,128,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: "10px solid transparent",
                      borderBottom: "10px solid transparent",
                      borderLeft: "18px solid rgba(74,222,128,0.9)",
                      marginLeft: "4px",
                      display: "block",
                    }}
                    aria-hidden
                  />
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.3)",
                  }}
                >
                  Demo video coming soon
                </span>
              </div>
            </div>

            <div
              style={{
                height: "0.5px",
                background: ds.colors.border.subtle,
                marginBottom: "20px",
              }}
            />

            <p
              style={{
                textAlign: "center",
                marginBottom: "16px",
                fontSize: ds.typography.fontSize.md,
                color: ds.colors.text.secondary,
              }}
            >
              Ready to see your store&apos;s score?
            </p>

            <Link
              href="/connect"
              onClick={() => setIsDemoOpen(false)}
              onMouseEnter={() => setModalCtaHovered(true)}
              onMouseLeave={() => setModalCtaHovered(false)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                textDecoration: "none",
                outline: ds.effects.outlineNone,
                background: modalCtaHovered
                  ? "#6ee89a"
                  : ds.colors.brand.primary,
                color: ds.colors.brand.primaryDark,
                fontSize: "15px",
                fontWeight: ds.typography.fontWeight.medium,
                borderRadius: ds.borderRadius.md,
                padding: "15px",
                transition: "all 0.15s ease",
                transform: modalCtaHovered ? "scale(1.02)" : "scale(1)",
              }}
            >
              Analyze my store →
            </Link>

            <p
              style={{
                textAlign: "center",
                marginTop: "12px",
                fontSize: ds.typography.fontSize.xs,
                color: ds.colors.text.muted,
              }}
            >
              Read-only access • No credit card • Free forever
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
