import { Popover } from 'antd';

const TaskHover = ({ image, statistics }) => {
    const popoverContent = (
        <div className="max-w-[300px]">
            <h4 className="font-bold text-lg mb-3">📊 Your Statistics</h4>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <StatCard
                    title="Pending Tasks"
                    value={statistics?.pending_task}
                    emoji="⏳"
                />
                <StatCard
                    title="Current Patients"
                    value={statistics?.total_patient}
                    emoji="👨‍⚕️"
                />
                <StatCard
                    title="Lifetime Patients"
                    value={statistics?.lifetime_total_patient}
                    emoji="🏥"
                />
                <StatCard
                    title="Total Notes"
                    value={statistics?.total_notes}
                    emoji="📝"
                />
            </div>

            <div className="bg-blue-50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">🎖️ Stethoscope Awards Progress</h4>
                <div className="space-y-2">
                    <Milestone
                        level="Bronze"
                        target={50}
                        current={statistics?.lifetime_total_patient}
                        emoji="🥉"
                    />
                    <Milestone
                        level="Silver"
                        target={250}
                        current={statistics?.lifetime_total_patient}
                        emoji="🥈"
                    />
                    <Milestone
                        level="Gold"
                        target={500}
                        current={statistics?.lifetime_total_patient}
                        emoji="🥇"
                    />
                </div>
            </div>
        </div>
    );

    return (
        <Popover content={popoverContent} title="Your DoDoc Performance">
            <div className="border bg-secondary hover:bg-primary hover:text-secondary text-primary px-4 py-4 rounded-2xl flex items-center transition-all ease-in-out gap-3 duration-300 cursor-pointer">
                <p className="text-6xl font-bold">{statistics?.pending_task}</p>
                <p className="text-2xl w-1/2">Pending Tasks</p>
            </div>
        </Popover>
    );
};

// Helper component for statistics cards
const StatCard = ({ emoji, title, value }) => (
    <div className="bg-gray-50 p-2 rounded text-center">
        <p className="text-2xl">{emoji}</p>
        <p className="font-bold text-xl">{value || 0}</p>
        <p className="text-sm text-gray-600">{title}</p>
    </div>
);

// Helper component for milestone progress
const Milestone = ({ emoji, level, target, current = 0 }) => {
    const percentage = Math.min(Math.round((current / target) * 100), 100);

    return (
        <div>
            <div className="flex justify-between text-sm mb-1">
                <span>{emoji} {level}</span>
                <span>{current}/{target}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

export default TaskHover;