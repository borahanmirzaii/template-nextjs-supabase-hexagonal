import { NextResponse } from 'next/server'

/**
 * Health Check Endpoint
 * Returns the health status of the application
 */
export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version || '0.1.0',
  })
}
