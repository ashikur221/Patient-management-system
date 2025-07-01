import CommonBanner from '@/components/common/CommonBanner';
import CommonSection from '@/components/common/CommonSection';
import CommonTitle from '@/components/common/CommonTitle';
import FirstTitle from '@/components/common/FirstTitle';
import img1 from '@/assets/images/about1.png';
import img2 from '@/assets/images/why2.png';
import img3 from '@/assets/images/about2.png';


import keepTrack from '@/assets/images/trackTasks.png';
import addTask from '@/assets/images/addTask.png';
import progressBar from '@/assets/images/progressBar.png';
import addNotes from '@/assets/images/addNotes.png';
import customizableTask from '@/assets/images/customizableTask.png';
import Differential from '@/assets/images/Differential.png';

import img5 from '@/assets/images/about3.png';
import img6 from '@/assets/images/about4.png';
import img7 from '@/assets/images/about5.png';
import img8 from '@/assets/images/about6.png';
import img9 from '@/assets/images/about7.png';
import CommonPageWrapper from '@/components/common/CommonPageWrapper';
import EmpowerCard from '@/components/common/EmpowerCard';
import { ScrollRestoration } from 'react-router-dom';

const About = () => {
    return (
        <div className='-mt-32'>
            <ScrollRestoration/>
            <CommonBanner
                title={'About'}
                breadcrumb={'Home > About'}
            />

            <CommonPageWrapper>
                <div className="mt-10 md:mt-32">
                    <CommonSection
                        title="The perfect To-Do list specialy designed for healthcare professionals"
                        description=" Dodoc – Stay Organized, Stay Focused  and Efficient — streamlining your clinic’s workflow, tracking patient progress,  and managing tasks with ease. Dodoc – Stay Organized, Stay Focused  and Efficient — streamlining your clinic’s workflow, tracking patient progress,  and managing tasks with ease."
                        img={img1}

                    />
                </div>

                {/* section Heading  */}
                <div className='flex flex-col items-center  pb-4 md:pb-10'>
                    <CommonTitle className="text-white">
                        Why Choose Dodoc
                    </CommonTitle>
                    <div className="w-[70%] mx-auto ">
                        <FirstTitle className="text-center ">
                            Why Healthcare <br /> Professionals Trust US
                        </FirstTitle>
                    </div>
                </div>


                <div className="space-y-10 md:space-y-24">
                    <CommonSection
                        title="Keep Track of All Tasks"
                        description="Dodoc is your to-do list designed specifically for doctors. Say goodbye to paper and pencil! Stay organized and keep track of all your tasks with ease. Dodoc helps you efficiently manage your responsibilities."
                        img={keepTrack}

                    />


                    <CommonSection
                        title="Add Tasks Easily and Efficiently"
                        description="Dodoc focuses on efficiency in every aspect. Adding tasks is quick and intuitive, ensuring you can effortlessly stay on top of your workload and focus on what really matters - your patients. "
                        img={addTask}
                        reverse={true}

                    />

                    <CommonSection
                        title="Progress Bar"
                        description="Stay on track with Dodoc’s progress bar feature. It shows you how far you've come with your tasks and how much is left to complete. Always know where you stand and feel motivated to reach your next milestone."
                        img={progressBar}
                    />

                    <CommonSection
                        title="Add Notes"
                        description="Easily document and track important details about your patients or tasks. With Dodoc, adding notes is quick and intuitive, ensuring all the information you need is always at your fingertips. Stay organized and focused on what's most important, without missing a beat."
                        img={addNotes}
                        reverse={true}
                    />

                    <CommonSection
                        title="Customizable Tasks for Individual Patients"
                        description="Dodoc allows you to add individual tasks specific to each patient, such as calling family members or scheduling follow-up appointments. These tasks can be linked to your templates, ensuring personalized care for each patient while maintaining an efficient workflow."
                        img={customizableTask}
                    />

                    <CommonSection
                        title="Stethoscope Awards"
                        description="Celebrate your milestones and hard work with Dodoc’s Stethoscope Awards (bronze, silver, gold). Track the number of patients you've treated and receive recognition for your dedication and progress. The more you achieve, the more you earn, helping you stay motivated and proud of your impact on patient care."
                        img={img7}
                        reverse={true}
                    />

                    <CommonSection
                        title="Color-Coding for Task Priority and ESI Levels"
                        description="Stay on top of your workflow with color-coded tasks that help you prioritize efficiently. Redindicates critical tasks that require immediate attention, while blue marks completed tasks. You can also assign ESI levels to patients, ensuring you prioritize according to urgency and patient condition. With Dodoc’s intuitive color-coding, you’ll always know what needs your focus, ensuring you never miss an important step in patient care."
                        img={img8}
                    />

                    <CommonSection
                        title="Track Your Differential Diagnosis"
                        description="Dodoc makes it easy to document and track your differential diagnosis. You can add and update your suspected diagnoses as new information becomes available, helping you stay organized and ready to take the next steps in your patient's care. "
                        img={Differential}
                        reverse={true}
                    />
                </div>

                <EmpowerCard/>

            </CommonPageWrapper>

        </div>
    );
};

export default About;