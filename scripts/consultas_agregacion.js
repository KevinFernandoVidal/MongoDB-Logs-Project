use("notificationSystem");

// 1. Notificaciones por canal
db.notifications_logs.aggregate([
  { $group: { _id: "$channel", total: { $sum: 1 } } }
]);

// 2. Falladas
db.notifications_logs.aggregate([
  { $match: { status: "failed" }},
  { $count: "total_failed" }
]);

// 3. Promedio de reintentos
db.notifications_logs.aggregate([
  { $group: { _id: null, retryAvg: { $avg: "$metadata.retryCount" }}}
]);

// 4. Notificaciones por estado
db.notifications_logs.aggregate([
  { $group: { _id: "$status", total: { $sum: 1 }}}
]);
