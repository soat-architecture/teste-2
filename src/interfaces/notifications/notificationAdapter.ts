export interface NotificationAdapter {
    sendSMS(to: string, message: string): Promise<void>
    sendEmail(to: string, subject: string, body: string): Promise<void>
    sendPush(to: string, title: string, body: string): Promise<void>
}

export class StubNotificationAdapter implements NotificationAdapter {
    async sendSMS(to: string, message: string) {
        console.log(`[Stub SMS] To: ${to} | Message: ${message}`)
    }

    async sendEmail(to: string, subject: string, body: string) {
        console.log(`[Stub Email] To: ${to} | Subject: ${subject} | Body: ${body}`)
    }

    async sendPush(to: string, title: string, body: string) {
        console.log(`[Stub Push] To: ${to} | Title: ${title} | Body: ${body}`)
    }
}
