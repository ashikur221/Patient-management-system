import { Button, Popover } from 'antd';
const content = (
    <div className=''>
        <h4>🎖️ Earn Your Stethoscope Awards!</h4>
        <p>
            With every patient you complete in <strong>Dodoc</strong>, you earn <strong>Stethoscope Points</strong> –  a reward system <br /> to track your progress and celebrate your dedication.
        </p>
        <p>Unlock awards as you grow:</p>
        <ul style={{ paddingLeft: "1rem" }}>
            <li>🥉 <strong>Bronze:</strong> 50 patients</li>
            <li>🥈 <strong>Silver:</strong> 250 patients</li>
            <li>🥇 <strong>Gold:</strong> 500 patients</li>
            <li>🥇 <strong>Platinum:</strong> 1000 patients</li>
        </ul>
        <p>
            These milestones reflect your real impact during clinical rotations and motivate you to keep going – one patient at a time.
        </p>
        <blockquote style={{ margin: "1em 0", fontStyle: "italic" }}>
            "Stay efficient, focused, make progress, and collect your next stethoscope!"
        </blockquote>
    </div>
);

const HoverText = ({ image, className }) => {
    return (
        <Popover content={content} title="DoDoc Award System">
            <img src={image} className={`w-12 ${className}`} alt="Bronze Stethoscope" />
        </Popover>
    );
};

export default HoverText;