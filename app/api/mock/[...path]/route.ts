import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

async function handleRequest(
    request: NextRequest,
    { params }: { params: Promise<{ path: string[] }> }
) {
    const { path } = await params
    const fullPath = '/' + path.join('/')
    const method = request.method

    // Find the mock endpoint in DB
    const endpoint = await prisma.endpoint.findFirst({
        where: {
            path: fullPath,
            method: method,
            isActive: true,
        },
    })

    if (!endpoint) {
        return NextResponse.json(
            { error: `Mock endpoint not found for ${method} ${fullPath}` },
            { status: 404 }
        )
    }

    // Simulate delay
    if (endpoint.delay > 0) {
        await new Promise((resolve) => setTimeout(resolve, endpoint.delay))
    }

    try {
        const body = JSON.parse(endpoint.responseBody)
        return NextResponse.json(body, { status: endpoint.statusCode })
    } catch {
        // If not valid JSON, return as text/plain or error
        return new NextResponse(endpoint.responseBody, {
            status: endpoint.statusCode,
            headers: { 'Content-Type': 'application/json' },
        })
    }
}

export const GET = handleRequest
export const POST = handleRequest
export const PUT = handleRequest
export const DELETE = handleRequest
export const PATCH = handleRequest
