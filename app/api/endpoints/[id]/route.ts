import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    await prisma.endpoint.delete({
        where: { id },
    })
    return NextResponse.json({ success: true })
}

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const data = await request.json()

    const endpoint = await prisma.endpoint.update({
        where: { id },
        data: {
            ...data,
            statusCode: data.statusCode ? parseInt(data.statusCode) : undefined,
            delay: data.delay ? parseInt(data.delay) : undefined,
        },
    })

    return NextResponse.json(endpoint)
}
