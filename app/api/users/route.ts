import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([
    { id: 1, name: 'Ali',email:'ali@gmail.com' },
    { id: 2, name: 'Ahmed', email:'ahmed@gmail.com' }
  ])
}
