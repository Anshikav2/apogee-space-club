import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import EventRegistration from "@/models/EventRegistration";

export async function GET() {
  try {
    await connectDB();

    const registrations = await EventRegistration.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      registrations,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch registrations",
      },
      { status: 500 }
    );
  }
}