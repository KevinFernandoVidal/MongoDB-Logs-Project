use("notificationSystem");

// Insertar
db.notifications_logs.insertOne({
    userId: "U2000",
    channel: "email",
    status: "sent",
    timestamp: new Date(),
    message: "Bienvenido a la plataforma",
    metadata: { ip: "10.0.0.10", retryCount: 0 }
});

// Seleccionar
db.notifications_logs.find().limit(5);

// Actualizar
db.notifications_logs.updateOne(
    { userId: "U2000" },
    { $set: { status: "failed", "metadata.retryCount": 1 } }
);

// Eliminar
db.notifications_logs.deleteOne({ userId: "U2000" });
