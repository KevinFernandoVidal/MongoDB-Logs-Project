use("notificationSystem");

db.notifications_logs.find({ status: "failed" });

db.notifications_logs.find({ channel: "whatsapp" });

db.notifications_logs.find({ "metadata.retryCount": { $gt: 1 } });
