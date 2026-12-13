import { useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import { scenarioIds } from "../../data/scenarioRegistry";
import "./TeamSetup.css";

function TeamSetup() {
  const { gameState, dispatch } = useGame();
  const savedTeam = gameState.session;

  const [teamName, setTeamName] = useState(savedTeam.teamName || "");

  const [members, setMembers] = useState(
    savedTeam.members?.length >= 4
      ? savedTeam.members
      : ["", "", "", ""]
  );

  const [error, setError] = useState("");

  function updateMember(index, value) {
    setMembers((previous) =>
      previous.map((member, i) => (i === index ? value : member))
    );
    setError("");
  }

  function addMember() {
    if (members.length < 5) {
      setMembers((previous) => [...previous, ""]);
    }
  }

  function removeMember(index) {
    if (members.length > 4) {
      setMembers((previous) =>
        previous.filter((_, i) => i !== index)
      );
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTeamName = teamName.trim();
    const cleanMembers = members.map((member) => member.trim());

    if (!cleanTeamName || cleanTeamName.length > 40) {
      setError("Please enter a team name of up to 40 characters.");
      return;
    }

    if (cleanMembers.length < 4 || cleanMembers.length > 5) {
      setError("Your team must have 4 or 5 members.");
      return;
    }

    if (cleanMembers.some(
      (member) => member.length < 1 || member.length > 30
    )) {
      setError("Please enter a valid name for every team member.");
      return;
    }

    dispatch({
  type: "UPDATE_SESSION",
  payload: {
    teamName: cleanTeamName,
    members: cleanMembers,

    sessionId: savedTeam.sessionId || crypto.randomUUID(),

    startedAt: savedTeam.startedAt || new Date().toISOString(),

    // Preserve the current scenario when editing an existing team.
    // Assign a random scenario only when starting a new session.
    scenarioId:
      savedTeam.scenarioId ||
      scenarioIds[Math.floor(Math.random() * scenarioIds.length)],
  },
});

    dispatch({
      type: "SET_SCREEN",
      payload: "clientBriefing",
    });
  }

  function goBack() {
    dispatch({
      type: "SET_SCREEN",
      payload: savedTeam.sessionId ? "clientBriefing" : "welcome",
    });
  }

  return (
    <PageLayout className="team-setup-page">
      <main className="team-setup-layout">

        {/* LEFT INTRODUCTION PANEL */}

        <section className="team-intro-panel">

          <span className="team-intro-label">
            THE PEOPLE BEHIND THE STRATEGY
          </span>

          <div className="team-intro-copy">
            <h1>
              Great teams.
              <br />
              <em>Better decisions.</em>
            </h1>

            <p>
              Bring your people together. Share perspectives.
              Find the strategy that moves business forward.
            </p>
          </div>

          <div className="team-visual">
            <div className="team-visual-heading">
              <span>YOUR TEAM</span>
              <span>01 — 05</span>
            </div>

            <div className="team-visual-members">
              {members.map((member, index) => (
                <div className="team-visual-member" key={index}>
                  <span className="visual-member-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="visual-member-name">
                    {member.trim() || `Team member ${index + 1}`}
                  </span>

                  <span className="visual-member-status">
                    {member.trim() ? "Added" : "Pending"}
                  </span>
                </div>
              ))}
            </div>

            <div className="team-visual-footer">
              <span>{members.filter((member) => member.trim()).length} members added</span>
              <span>4–5 required</span>
            </div>
          </div>

          <div className="team-intro-bottom">
            <span>THINK</span>
            <span>·</span>
            <span>ANALYSE</span>
            <span>·</span>
            <span>DECIDE</span>
          </div>

        </section>

        {/* RIGHT REGISTRATION FORM */}

        <section className="team-form-section">

          <div className="team-form-heading">
            <span className="form-eyebrow">TEAM REGISTRATION</span>

            <h2>
              {savedTeam.sessionId ? "Edit your team" : "Build your team"}
            </h2>

            <p>Let's get your consulting team ready.</p>
          </div>

          <form onSubmit={handleSubmit} className="team-form">

            <div className="form-field-heading">
              <label htmlFor="teamName">Team name</label>
              <span>01 / 02</span>
            </div>

            <input
              id="teamName"
              className="team-name-input"
              type="text"
              placeholder="Give your team a name"
              value={teamName}
              maxLength={40}
              onChange={(event) => {
                setTeamName(event.target.value);
                setError("");
              }}
            />

            <div className="team-character-count">
              {teamName.length}/40 characters
            </div>

            <div className="form-section-divider"></div>

            <div className="form-field-heading member-field-heading">
              <div>
                <label>Team members</label>
                <p>Who will be entering the boardroom?</p>
              </div>

              <div className="member-counter">
                <strong>{members.length}</strong>
                <span>/ 5</span>
              </div>
            </div>

            <div className="team-member-fields">
              {members.map((member, index) => (
                <div className="team-member-row" key={index}>

                  <span className="team-member-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <input
                    type="text"
                    placeholder={`Enter member ${index + 1} name`}
                    value={member}
                    maxLength={30}
                    onChange={(event) =>
                      updateMember(index, event.target.value)
                    }
                    aria-label={`Member ${index + 1} name`}
                  />

                  {members.length > 4 && (
                    <button
                      type="button"
                      className="remove-member"
                      onClick={() => removeMember(index)}
                    >
                      Remove
                    </button>
                  )}

                </div>
              ))}
            </div>

            {members.length < 5 && (
              <button
                type="button"
                className="add-member"
                onClick={addMember}
              >
                <span>+</span>
                Add another member
              </button>
            )}

            {error && (
              <p className="team-form-error" role="alert">
                {error}
              </p>
            )}

            <div className="form-section-divider action-divider"></div>

            <button type="submit" className="team-submit-button">
              Save team & continue
              <span>→</span>
            </button>

            <button
              type="button"
              className="team-back-button"
              onClick={goBack}
            >
              Back
            </button>

            <p className="team-form-note">
              Minimum 4 members · Maximum 5 members
            </p>

          </form>
        </section>

      </main>
    </PageLayout>
  );
}

export default TeamSetup;
