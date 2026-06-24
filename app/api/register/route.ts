import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import EventRegistration from "@/models/EventRegistration";

export async function GET() {
  try {
    await connectDB();

    return NextResponse.json({
      success: true,
      message: "MongoDB Connected Successfully",
    });
  } catch (error: any) {
    console.log("DB ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const registration = await EventRegistration.create({
      name: body.name,
      email: body.email,
      phone: body.phone,
      branch: body.branch,
      year: body.year,
      event: body.event,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registration Successful",
        registration,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Registration Failed",
      },
      { status: 500 }
    );
  }
}