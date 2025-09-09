

export const socketService = (io, socket) => {
    const userId = socket.handshake.query.userId
    socket.join(userId)

    socket.on('disconnect', () => {
        console.log('User disconnected:', userId)
    })
}

