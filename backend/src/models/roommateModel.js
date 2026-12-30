const { pool } = require('../config/db');

/**
 * Send a roommate connection request
 */
const sendRoommateRequest = async (senderId, receiverId, message = '') => {
  if (Number(senderId) === Number(receiverId)) {
    const error = new Error('You cannot send a roommate request to yourself');
    error.statusCode = 400;
    throw error;
  }

  const [users] = await pool.query(`SELECT id FROM users WHERE id = ?`, [receiverId]);
  if (users.length === 0) {
    const error = new Error('Roommate user not found');
    error.statusCode = 404;
    throw error;
  }

  const [existing] = await pool.query(
    `SELECT * FROM roommate_requests
     WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)`,
    [senderId, receiverId, receiverId, senderId]
  );

  if (existing.length > 0) {
    const row = existing[0];
    if (row.sender_id === Number(senderId)) {
      await pool.query(
        `UPDATE roommate_requests SET status = 'pending', message = ?, updated_at = NOW() WHERE id = ?`,
        [message, row.id]
      );
      return { id: row.id, senderId, receiverId, status: 'pending', message };
    }
    return {
      id: row.id,
      senderId: row.sender_id,
      receiverId: row.receiver_id,
      status: row.status,
      message: row.message
    };
  }

  const [result] = await pool.query(
    `INSERT INTO roommate_requests (sender_id, receiver_id, status, message)
     VALUES (?, ?, 'pending', ?)`,
    [senderId, receiverId, message]
  );

  return {
    id: result.insertId,
    senderId,
    receiverId,
    status: 'pending',
    message
  };
};

/**
 * Get roommate requests for a user (both incoming and outgoing)
 */
const getUserRoommateRequests = async (userId) => {
  const [rows] = await pool.query(
    `SELECT rr.*,
            sender.name AS sender_name,
            sender.email AS sender_email,
            sender.phone AS sender_phone,
            sender.avatar AS sender_avatar,
            receiver.name AS receiver_name,
            receiver.email AS receiver_email,
            receiver.phone AS receiver_phone,
            receiver.avatar AS receiver_avatar
     FROM roommate_requests rr
     JOIN users sender ON rr.sender_id = sender.id
     JOIN users receiver ON rr.receiver_id = receiver.id
     WHERE rr.sender_id = ? OR rr.receiver_id = ?
     ORDER BY rr.updated_at DESC`,
    [userId, userId]
  );

  return rows.map(r => ({
    id: r.id,
    senderId: r.sender_id,
    receiverId: r.receiver_id,
    status: r.status,
    message: r.message,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    isIncoming: r.receiver_id === userId,
    otherUser: r.receiver_id === userId ? {
      id: r.sender_id,
      name: r.sender_name,
      email: r.sender_email,
      phone: r.sender_phone,
      avatar: r.sender_avatar
    } : {
      id: r.receiver_id,
      name: r.receiver_name,
      email: r.receiver_email,
      phone: r.receiver_phone,
      avatar: r.receiver_avatar
    }
  }));
};

/**
 * Update request status (accepted / rejected)
 */
const updateRoommateRequestStatus = async (requestId, userId, status) => {
  const [rows] = await pool.query(
    `SELECT * FROM roommate_requests WHERE id = ?`,
    [requestId]
  );

  if (rows.length === 0) {
    const error = new Error('Roommate request not found');
    error.statusCode = 404;
    throw error;
  }

  const req = rows[0];
  if (req.receiver_id !== userId && req.sender_id !== userId) {
    const error = new Error('Unauthorized to update this request');
    error.statusCode = 403;
    throw error;
  }

  await pool.query(
    `UPDATE roommate_requests SET status = ? WHERE id = ?`,
    [status, requestId]
  );

  return { id: requestId, status };
};

/**
 * Delete / cancel a roommate request (sender can cancel; either party can remove)
 */
const deleteRoommateRequest = async (requestId, userId) => {
  const [rows] = await pool.query(
    `SELECT * FROM roommate_requests WHERE id = ?`,
    [requestId]
  );
  if (rows.length === 0) {
    const error = new Error('Roommate request not found');
    error.statusCode = 404;
    throw error;
  }
  const req = rows[0];
  if (req.sender_id !== userId && req.receiver_id !== userId) {
    const error = new Error('Unauthorized to delete this request');
    error.statusCode = 403;
    throw error;
  }
  await pool.query(`DELETE FROM roommate_requests WHERE id = ?`, [requestId]);
  return { deleted: true, id: requestId };
};

module.exports = {
  sendRoommateRequest,
  getUserRoommateRequests,
  updateRoommateRequestStatus,
  deleteRoommateRequest
};
