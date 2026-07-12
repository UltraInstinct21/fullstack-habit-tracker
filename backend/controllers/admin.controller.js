const userModel = require('../models/users.model');
const habitModel = require('../models/habits.model');
const habitLogModel = require('../models/habit_logs.model');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find({}, { password: 0 });
        const userIds = users.map(u => u._id);

        const [habitCounts, lastLogs] = await Promise.all([
            habitModel.aggregate([
                { $match: { userId: { $in: userIds } } },
                { $group: { _id: '$userId', count: { $sum: 1 } } }
            ]),
            habitLogModel.aggregate([
                { $match: { userId: { $in: userIds } } },
                { $group: { _id: '$userId', lastDate: { $max: '$date' } } }
            ])
        ]);

        const countMap = {};
        habitCounts.forEach(h => countMap[h._id.toString()] = h.count);

        const activeMap = {};
        lastLogs.forEach(l => activeMap[l._id.toString()] = l.lastDate);

        const enriched = users.map(u => ({
            ...u.toObject(),
            habitCount: countMap[u._id.toString()] || 0,
            lastActive: activeMap[u._id.toString()] || null
        }));

        res.json(enriched);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
