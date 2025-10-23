import React, { createContext, useReducer } from 'react';

const initialState = {
  students: [],
  selectedStudent: "",
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_STUDENTS':
      return { ...state, students: action.payload };
    case 'SELECT_STUDENT':
      return { ...state, selectedStudent: action.payload };
    default:
      return state;
  }
};

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StudentContext.Provider value={{ state, dispatch }}>
      {children}
    </StudentContext.Provider>
  );
};
