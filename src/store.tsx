import React, { createContext, useReducer, ReactNode, Dispatch } from 'react';
import PropTypes from 'prop-types';
import { PassType, StudentType, SessionUser } from '@/lib/types'

/**
 * Global application interface (ui) state
 */

interface permit_states {
  id: string;
  created_at: string;
  state: string;
  hogar: string;
}

interface UI {
  pass: PassType[];
  passStudent: PassType[];
  showSettings: boolean;
  showSleep: boolean;
  permit_states: permit_states;
}

const ui: UI = {
    pass: [],
    passStudent: [],
    showSettings: false,
    showSleep: false,
    permit_states: {} as permit_states,
};

/**
 * The logged in user information
 */
interface User {
    students: StudentType[];
    student: StudentType;
    reload: boolean;  
    sessionUser: SessionUser;
    showSpecialOnly: boolean;
}

const user: User = {
    students: [],
    student: {} as StudentType,
    reload: false,
    sessionUser: {} as SessionUser,
    showSpecialOnly: false,
};

interface AttendanceRate {
  percentage: number;
  total: number;
  assistance: number;
}
interface Worship {
  attendanceRate: AttendanceRate;
}

const worship: Worship = {
  attendanceRate: {
    percentage: 0,
    total: 0,
    assistance: 0,
  },
}

// 👨‍💻 Los estados para el resto de paginas van aca abajo, declarados como user o interface
// agregarlos a ApplicationState
// ⚠️ DOCUMENTAR EN EL FORMATO DE USER!!!!! ⚠️

/**
 * The application global state
 */
interface ApplicationState {
  ui: UI;
  user: User;
  worship: Worship;
}

const initialState: ApplicationState = {
  ui,
  user,
  worship,
};

const store = createContext<{
  state: ApplicationState;
  dispatch: Dispatch<Action>;
}>({ state: initialState, dispatch: () => null });

const { Provider } = store;

type Action =
  | { type: 'SET_USER_DATA'; payload: StudentType[] }
  | { type: 'SET_PASS_STUDENT'; payload: PassType[] }
  | { type: 'SET_USER'; payload: StudentType }
    | { type: 'SET_PASS'; payload: PassType[] }
    | { type: 'SET_SHOWSETTINGS'; payload: boolean}
    | { type: 'SET_SLEEP'; payload: boolean}
    | { type: 'SET_RELOAD'; payload: boolean}
    | { type: 'SET_SESSION_USER'; payload: SessionUser }
    | { type: 'SET_PERMIT_STATES'; payload: permit_states }
    | { type: 'SET_SPECIAL_ONLY'; payload: boolean }
    | { type: 'SET_ATTENDANCE_RATE'; payload: AttendanceRate}
/**
 * stateReducer - mutates parts of the state according to the action type
 * @param {ApplicationState} state - The current application state
 * @param {Action} action - The action that mutates the state
 */
const stateReducer = (state: ApplicationState, action: Action): ApplicationState => {
  switch (action.type) {
    case 'SET_USER_DATA':
      return {
        ...state,
        user: {
          ...state.user,
          students: action.payload,
        },
      };
    case 'SET_USER':
      return {
        ...state,
        user: {
          ...state.user,
          student: action.payload as StudentType,
        },
      };
      case 'SET_ATTENDANCE_RATE':
        return {
          ...state,
          worship: {
            ...state.worship,
            attendanceRate: action.payload as AttendanceRate,
          },
        };
    case 'SET_PASS':
        return {
            ...state,
            ui: {
            ...state.ui,
            pass: action.payload,
            },
        };
    case 'SET_PASS_STUDENT':
        return {
            ...state,
            ui: {
            ...state.ui,
            passStudent: action.payload,
            },
        };
    case 'SET_SHOWSETTINGS':
        return {
            ...state,
            ui: {
            ...state.ui,
            showSettings: action.payload,
            },
        };
    case 'SET_SLEEP':
        return {
            ...state,
            ui: {
            ...state.ui,
            showSleep: action.payload,
            },
        };
    case 'SET_PERMIT_STATES':
        return {
            ...state,
            ui: {
            ...state.ui,
            permit_states: action.payload,
            },
        };
    case 'SET_RELOAD':
        return {
            ...state,
            user: {
            ...state.user,
            reload: action.payload,
            },
        };
    case 'SET_SESSION_USER':
      return {
          ...state,
          user: {
              ...state.user,
              sessionUser: action.payload,
          },
      };

    default:
      throw new Error('Unsupported action type');
  }
};

interface StateProviderProps {
  children: ReactNode;
}

const StateProvider: React.FC<StateProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(stateReducer, initialState);


  return (
    <Provider value={{ state, dispatch }}>
      {children}
    </Provider>
  );
};

StateProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { store, StateProvider };