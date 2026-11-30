"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import "./styles/StartupDisclaimer.css";

export function StartupDisclaimer({ children }: { children: ReactNode }) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [dismissing, setDismissing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (acknowledged) {
      document.getElementById("dashboard-content")?.focus({ preventScroll: true });
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) return;

    const preventCancel = (event: Event) => event.preventDefault();
    dialog.addEventListener("cancel", preventCancel);
    dialog.showModal();
    headingRef.current?.focus();

    return () => {
      dialog.removeEventListener("cancel", preventCancel);
      dialog.close();
    };
  }, [acknowledged]);

  return (
    <>
      <div className="contents" inert={!acknowledged}>
        {children}
      </div>
      {!acknowledged && (
        <>
          <dialog
            ref={dialogRef}
            className="startup-disclaimer"
            aria-labelledby="startup-disclaimer-title"
            closedby="none"
            data-dismissing={dismissing || undefined}
            onAnimationEnd={(event) => {
              if (event.animationName === "startup-disclaimer-dismiss") {
                setAcknowledged(true);
              }
            }}
          >
            <div className="startup-disclaimer-body">
              <h1 id="startup-disclaimer-title" ref={headingRef} tabIndex={-1}>
                Demo Data Disclaimer
              </h1>
              <p>
                The bundled demo dataset uses a mix of randomly generated and hand-written sample
                entries for development, testing, and demonstration. Patient and provider profiles,
                appointments, and clinical histories are fictional. They are not based on
                anyone&apos;s personal or medical records and are not intended to identify or describe
                any real person, living or deceased. Any resemblance to an actual person or their
                circumstances is entirely coincidental.
              </p>
              <p>
                Medication names and other healthcare terms may refer to real products or conditions.
                The sample records are for demonstration only and should not be used for clinical
                care or decision-making.
              </p>
              <button type="button" disabled={dismissing} onClick={() => setDismissing(true)}>
                I understand
              </button>
            </div>
          </dialog>
          <div className="startup-disclaimer-cover" aria-hidden="true" />
        </>
      )}
    </>
  );
}
