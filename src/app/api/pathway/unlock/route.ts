
import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";

import {
  createPathwaySession,
  pathwaySessionConfig,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { passcode } = await request.json();

    if (typeof passcode !== "string" || passcode.length > 128) {
      return NextResponse.json(
        { message: "Invalid passcode." },
        { status: 400 }
      );
    }

    const correctPasscode = process.env.DEVELOPER_PATHWAY_PASSCODE;

    if (!correctPasscode) {
      console.error("DEVELOPER_PATHWAY_PASSCODE is not configured.");

      return NextResponse.json(
        { message: "Authentication is temporarily unavailable." },
        { status: 500 }
      );
    }

    const submitted = Buffer.from(passcode, "utf8");
    const expected = Buffer.from(correctPasscode, "utf8");

    const isValid =
      submitted.length === expected.length &&
      timingSafeEqual(submitted, expected);

    if (!isValid) {
      return NextResponse.json(
        { message: "The passcode is incorrect." },
        { status: 401 }
      );
    }

    const token = await createPathwaySession();

    const response = NextResponse.json({
      success: true,
      message: "Access granted.",
    });

    response.cookies.set({
      name: pathwaySessionConfig.name,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: pathwaySessionConfig.maxAge,
    });

    return response;
  } catch (error) {
    console.error("Pathway authentication error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
