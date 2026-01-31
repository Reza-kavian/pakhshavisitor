"use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    import("../../vendor/bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}
