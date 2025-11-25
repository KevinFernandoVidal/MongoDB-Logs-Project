use("notificationSystem");

for (let i = 1; i <= 100; i++) {
    db.notifications_logs.insertOne({
        userId: "U" + (1000 + i),
        channel: ["email", "sms", "whatsapp", "push"][Math.floor(Math.random()*4)],
        status: ["sent", "failed", "pending"][Math.floor(Math.random()*3)],
        timestamp: new Date(),
        message: "Mensaje número " + i,
        metadata: {
            ip: "192.168.0." + (i % 255),
            retryCount: Math.floor(Math.random()*3)
        }
    });
}
print("100 documentos insertados correctamente.");
