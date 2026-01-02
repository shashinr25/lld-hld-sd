import React, { useState, useReducer, useContext } from "react";
import Tab from "./Tab";
import Profile from "./Profile";
import Interest from "./Interest";
import Settings from "./Settings";
import "./index.less";

function TabularComponent() {
  const tabs = ["profile", "interest", "settings"];
  const initialState = {
    profile: {
      name: "",
      age: null,
      emeil: "",
    },
    interest: [],
    settings: "dark",
    errors: [],
  };

  const [currTab, setCurrTab] = useState(tabs[0]);

  const reducer = (state = initialState, action) => {
    switch (action.type) {
      case "error": {
      }
      // case
    }
  };

  return (
    <>
      <div className="tab-form-container">
        {tabs.map((tab) => {
          return (
            <>
              <Tab name={tab} handleClick={(tab) => setCurrTab(tab)} />
            </>
          );
        })}
      </div>
      <div className="tab-container">
        {currTab === tabs[0] && <Profile />}
        {currTab === tabs[1] && <Interest />}
        {currTab === tabs[2] && <Settings />}
      </div>
      <div className="tab-action">
        {currTab !== tabs[0] && (
          <button
            id="prev-tab"
            onClick={() => setCurrTab((prev) => tabs[tabs.indexOf(prev) - 1])}
          >
            Prev
          </button>
        )}
        {currTab === tabs[2] ? (
          <button id="submit">Submit</button>
        ) : (
          <button
            id="next-tab"
            onClick={() => {
              setCurrTab((prev) => tabs[tabs.indexOf(prev) + 1]);
            }}
          >
            Next
          </button>
        )}
      </div>
    </>
  );
}

export default TabularComponent;
