import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
    const endpoints = await prisma.endpoint.findMany({
        orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(endpoints)
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()
        const endpoint = await prisma.endpoint.create({
            data: {
                name: data.name,
                path: data.path,
                method: data.method,
                responseBody: data.responseBody,
                statusCode: parseInt(data.statusCode) || 200,
                delay: parseInt(data.delay) || 0,
                isActive: true,
            },
        })
        return NextResponse.json(endpoint)
    } catch (error: unknown) {
        if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
            return NextResponse.json({ error: 'Path already exists' }, { status: 400 })
        }
        return NextResponse.json({ error: 'Failed to create endpoint' }, { status: 500 })
    }
}
