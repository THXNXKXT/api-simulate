'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'EN' | 'TH'

type Translations = {
    [key in Language]: {
        dashboard: string
        newEndpoint: string
        createMock: string
        friendlyName: string
        endpointPath: string
        method: string
        statusCode: string
        delay: string
        responseBody: string
        create: string
        testMock: string
        noEndpoints: string
        noEndpointsDesc: string
        createFirst: string
        manageMonitor: string
        configNew: string
        apiTester: string
        sendRequest: string
        response: string
        loading: string
        deleteConfirm: string
        documentation: string
        docsIntro: string
        docsEndpoint: string
        docsTesting: string
        docsEndpointDesc: string
        docsResponseTitle: string
        docsResponseDesc: string
        docsNetworkTitle: string
        docsNetworkDesc: string
        docsTestingDesc: string
        docsLocalOnlyTitle: string
        docsLocalOnlyDesc: string
    }
}

const translations: Translations = {
    EN: {
        dashboard: 'Dashboard',
        newEndpoint: 'New Endpoint',
        createMock: 'Create Mock',
        friendlyName: 'Friendly Name',
        endpointPath: 'Endpoint Path',
        method: 'Method',
        statusCode: 'Status Code',
        delay: 'Delay (ms)',
        responseBody: 'Response Body (JSON)',
        create: 'Create Endpoint',
        testMock: 'Test Mock',
        noEndpoints: 'No endpoints yet',
        noEndpointsDesc: 'Start by creating your first mock endpoint to test your application frontend without a real backend.',
        createFirst: 'Create your first mock',
        manageMonitor: 'Manage and monitor your simulated endpoints',
        configNew: 'Configure your new simulated API endpoint',
        apiTester: 'API Tester',
        sendRequest: 'Send Request',
        response: 'Response',
        loading: 'Loading...',
        deleteConfirm: 'Are you sure you want to delete this endpoint?',
        documentation: 'Documentation',
        docsIntro: 'Welcome to API Simulate documentation. Learn how to create and use mock endpoints.',
        docsEndpoint: 'Endpoint Usage',
        docsTesting: 'In-app Testing',
        docsEndpointDesc: 'All endpoints are created under the path prefix `/api/mock`. For example: If you set the path to `/v1/user`, it will be available at `/api/mock/v1/user`. Supports methods: GET, POST, PUT, DELETE, PATCH.',
        docsResponseTitle: 'Custom Responses',
        docsResponseDesc: 'Set any Status Code (200, 404, 500, etc.). Define Response Body freely as JSON. Data will be returned with Content-Type: application/json.',
        docsNetworkTitle: 'Network Simulation',
        docsNetworkDesc: 'Set Delay (ms) to simulate slow networks. Perfect for testing loading states on your frontend.',
        docsTestingDesc: 'Test APIs immediately using the "Send Request" button on the Dashboard. Displays JSON response and actual response time.',
        docsLocalOnlyTitle: 'Local Development Only',
        docsLocalOnlyDesc: 'Designed for local development only. All data is stored in your local SQLite database.',
    },
    TH: {
        dashboard: 'แดชบอร์ด',
        newEndpoint: 'สร้าง Endpoint ใหม่',
        createMock: 'สร้าง Mock',
        friendlyName: 'ชื่อเรียก',
        endpointPath: 'ที่อยู่ Endpoint',
        method: 'Method',
        statusCode: 'Status Code',
        delay: 'ดีเลย์ (ms)',
        responseBody: 'ข้อมูลตอบกลับ (JSON)',
        create: 'สร้าง Endpoint',
        testMock: 'ทดสอบ Mock',
        noEndpoints: 'ยังไม่มี Endpoint',
        noEndpointsDesc: 'เริ่มสร้าง mock endpoint แรกของคุณเพื่อทดสอบ frontend โดยไม่ต้องมี backend จริง',
        createFirst: 'สร้าง mock แรกของคุณ',
        manageMonitor: 'จัดการและตรวจสอบ endpoint ที่คุณจำลองขึ้น',
        configNew: 'ตั้งค่า API endpoint ที่คุณต้องการจำลอง',
        apiTester: 'ตัวทดสอบ API',
        sendRequest: 'ส่ง Request',
        response: 'การตอบกลับ',
        loading: 'กำลังโหลด...',
        deleteConfirm: 'คุณแน่ใจหรือไม่ว่าต้องการลบ endpoint นี้?',
        documentation: 'เอกสารคู่มือ',
        docsIntro: 'ยินดีต้อนรับสู่คู่มือการใช้งาน API Simulate เรียนรู้วิธีสร้างและใช้งาน mock endpoint',
        docsEndpoint: 'การใช้งาน Endpoint',
        docsTesting: 'การทดสอบในแอป',
        docsEndpointDesc: 'Endpoint ทุกอันจะถูกสร้างภายใต้ path prefix `/api/mock` ตัวอย่าง: หากคุณตั้ง path เป็น `/v1/user` คุณสามารถเรียกใช้งานได้ที่ `/api/mock/v1/user` รองรับ Method: GET, POST, PUT, DELETE, PATCH',
        docsResponseTitle: 'การตอบกลับที่กำหนดเอง',
        docsResponseDesc: 'กำหนด Status Code ได้ตามต้องการ (200, 404, 500, ฯลฯ) กำหนด Response Body เป็นระแบบ JSON ได้อิสระ ข้อมูลจะถูกส่งกลับพร้อม Header Content-Type: application/json',
        docsNetworkTitle: 'การจำลองเครือข่าย',
        docsNetworkDesc: 'กำหนดค่า Delay (ms) เพื่อจำลองเน็ตช้า เหมาะสำหรับทดสอบ Loading State บน Frontend',
        docsTestingDesc: 'ใช้ปุ่ม "ส่ง Request" บน Dashboard เพื่อทดสอบ API ได้ทันที แสดงผลลัพธ์ JSON และเวลาที่ใช้ในการตอบกลับจริง',
        docsLocalOnlyTitle: 'ใช้สำหรับการพัฒนาในเครื่องเท่านั้น',
        docsLocalOnlyDesc: 'ระบบนี้ออกแบบมาเพื่อใช้จำลอง API สำหรับการพัฒนาแอปในเครื่องเท่านั้น ข้อมูลทั้งหมดจะถูกเก็บไว้ใน SQLite ในเครื่องของคุณ',
    },
}

interface LanguageContextType {
    lang: Language
    setLang: (lang: Language) => void
    t: (key: keyof Translations['EN']) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Language>('EN')

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('lang') as Language
        if (saved && (saved === 'EN' || saved === 'TH') && saved !== lang) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setLang(saved)
        }
    }, [lang])

    const handleSetLang = (newLang: Language) => {
        setLang(newLang)
        localStorage.setItem('lang', newLang)
    }

    const t = (key: keyof Translations['EN']) => translations[lang][key]

    return (
        <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export const useTranslation = () => {
    const context = useContext(LanguageContext)
    if (!context) throw new Error('useTranslation must be used within LanguageProvider')
    return context
}
