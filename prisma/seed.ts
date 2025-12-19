import { PrismaClient } from '@prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql'

const prismaClientSingleton = () => {
    const adapter = new PrismaLibSql({
        url: 'file:./prisma/dev.db',
    })
    return new PrismaClient({ adapter })
}

const prisma = prismaClientSingleton()

const mocks = [
    {
        name: 'Get User Profile',
        path: '/v1/user/profile',
        method: 'GET',
        statusCode: 200,
        delay: 100,
        responseBody: JSON.stringify({ id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin' }),
    },
    {
        name: 'Login Authentication',
        path: '/v1/auth/login',
        method: 'POST',
        statusCode: 200,
        delay: 500,
        responseBody: JSON.stringify({ token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...', user: { id: 1, name: 'John Doe' } }),
    },
    {
        name: 'Product List',
        path: '/v1/products',
        method: 'GET',
        statusCode: 200,
        delay: 200,
        responseBody: JSON.stringify([
            { id: 101, name: 'Wireless Mouse', price: 29.99 },
            { id: 102, name: 'Mechanical Keyboard', price: 89.99 },
            { id: 103, name: 'Gaming Monitor', price: 199.99 }
        ]),
    },
    {
        name: 'Server Status Error',
        path: '/v1/status',
        method: 'GET',
        statusCode: 503,
        delay: 0,
        responseBody: JSON.stringify({ error: 'Service Unavailable', maintenance: true }),
    },
    {
        name: 'Create Order',
        path: '/v1/orders',
        method: 'POST',
        statusCode: 201,
        delay: 1000,
        responseBody: JSON.stringify({ orderId: 'ORD-99283', status: 'created', createdAt: '2025-12-19T10:00:00Z' }),
    },
    {
        name: 'Update User Avatar',
        path: '/v1/user/avatar',
        method: 'PATCH',
        statusCode: 200,
        delay: 300,
        responseBody: JSON.stringify({ success: true, url: 'https://api.simulate/avatars/user1.jpg' }),
    },
    {
        name: 'Delete Comment',
        path: '/v1/comments/45',
        method: 'DELETE',
        statusCode: 204,
        delay: 150,
        responseBody: '',
    },
    {
        name: 'Verify OTP',
        path: '/v1/auth/verify-otp',
        method: 'POST',
        statusCode: 400,
        delay: 50,
        responseBody: JSON.stringify({ error: 'Invalid OTP code' }),
    }
]

async function main() {
    console.log('Seeding data...')
    // Clean existing
    await prisma.endpoint.deleteMany()

    for (const mock of mocks) {
        await prisma.endpoint.create({
            data: mock
        })
    }
    console.log('Seed completed successfully!')
    process.exit(0)
}

main().catch(e => {
    console.error(e)
    process.exit(1)
})
