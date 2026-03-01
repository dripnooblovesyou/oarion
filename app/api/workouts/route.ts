import { NextRequest, NextResponse } from "next/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export async function POST(req: NextRequest) {
  const data = await req.json();
  console.log("Workout received:", data);
  // Here, save to Firebase later
  return NextResponse.json({ success: true });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const docRef = await addDoc(collection(db, "workouts"), data);
    return NextResponse.json({ success: true, id: docRef.id });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message });
  }
}