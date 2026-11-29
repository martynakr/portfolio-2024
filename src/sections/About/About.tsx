import H3 from "../../components/typography/H3/H3";
import styles from "./About.module.scss";
import meImage from "../../assets/me.jpeg";

const About = () => {
    return (
        <section id="about" className={styles.about}>
            <img
                src={meImage}
                alt="woman standing on a bridge"
                className={styles.image}
            />
            <div>
                <H3 className={styles.heading}>ABOUT ME</H3>
                <p>
                    I'm a Full Stack Developer and Technical Trainer
                    working across React, TypeScript, Node.js and AWS. I teach
                    an intensive software development bootcamp, where I design
                    curriculum, review code and guide students through
                    debugging, testing and industry development practices.
                </p>
                <p>
                    I'm looking for a software engineering role where I can
                    build and maintain production software, contribute to
                    technical decisions and keep growing as part of a
                    collaborative engineering team.
                </p>
            </div>
        </section>
    );
};

export default About;
