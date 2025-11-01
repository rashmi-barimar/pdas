import "./App.css";
import "bulma/css/bulma.css";
import { ProfileCard } from "./ProfileCard";
import alexa from "./images/alexa.png";
import cortana from "./images/cortana.png";
import siri from "./images/siri.png";

const App = () => {
  return (
    <div>
      <section class="hero is-primary mb-6">
        <div class="hero-body">
          <p class="title">Personal Digital Assistants</p>
        </div>
      </section>
      <div class="container">
        <section class="section">
          <div class="columns">
            <div class="column is-4">
              <ProfileCard
                image={alexa}
                title="Alexa"
                handle="@alexa99"
                description="Alexa is Amazon’s voice-controlled virtual assistant that helps users perform tasks, answer questions, and control smart devices using natural language commands."
              />
            </div>
            <div class="column is-4">
              <ProfileCard
                image={cortana}
                title="Cortana"
                handle="@cortana48"
                description="Cortana is Microsoft’s virtual assistant designed to help users with tasks, reminders, and information through voice and text commands."
              />
            </div>
            <div class="column is-4">
              <ProfileCard
                image={siri}
                title="Siri"
                handle="@siri87"
                description="Siri is Apple’s intelligent voice assistant that helps users perform tasks, answer questions, and control devices through natural language interaction."
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;
