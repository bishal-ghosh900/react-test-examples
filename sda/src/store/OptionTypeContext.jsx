import { createContext, use, useState } from "react";

const OptionTypeContext = createContext({
  optionState: [
    {
      title: "Field Check",
      name: "Field Check",
      active: false,
      options: ["New", "Old"],
    },
    {
      title: "Field Related Activity",
      name: "FRA",
      active: false,
      options: ["New", "Old"],
    },
    {
      title: "Condition",
      name: "Condition",
      active: false,
      options: ["New", "Old"],
    },
    {
      title: "Coding",
      name: "Coding",
      active: false,
      options: ["New", "Old"],
    },
  ],

  setActiveDropdownOption: () => {},
  setDropdownInActive: () => {},
  anyOptionActive: () => {},
});

export const OptionTypeProvider = ({ children }) => {
  const [optionsState, setOptionsState] = useState([
    {
      title: "Field Check",
      name: "Field Check",
      active: false,
      options: [
        { title: "Create New Exception", to: "/exceptionForm/fieldCheck" },
        { title: "History", to: "/history/fieldCheck" },
      ],
    },
    {
      title: "Field Related Activity",
      name: "FRA",
      active: false,
      options: [
        { title: "Create New Exception", to: "/exceptionForm/fra" },
        { title: "History", to: "/history/fra" },
      ],
    },
    {
      title: "Condition",
      name: "Condition",
      active: false,
      options: [
        { title: "Create New Exception", to: "/error" },
        { title: "History", to: "/error" },
      ],
    },
    {
      title: "Coding",
      name: "Coding",
      active: false,
      options: [
        { title: "Create New Exception", to: "/error" },
        { title: "History", to: "/error" },
      ],
    },
  ]);

  const setActiveDropdownOption = (index) => {
    const newOptionState = [
      ...optionsState.map((option) => ({ ...option, active: false })),
    ];
    newOptionState[index].active = true;
    setOptionsState(newOptionState);
  };

  const setDropdownInActive = () => {
    const newOptionState = [
      ...optionsState.map((option) => ({ ...option, active: false })),
    ];
    setOptionsState(newOptionState);
  };

  const anyOptionActive = () => {
    return optionsState.filter((option) => option.active === true).length !== 0;
  };

  return (
    <OptionTypeContext
      value={{
        optionsState,
        anyOptionActive,
        setActiveDropdownOption,
        setDropdownInActive,
      }}
    >
      {children}
    </OptionTypeContext>
  );
};

export const useOptionsContext = () => use(OptionTypeContext);
