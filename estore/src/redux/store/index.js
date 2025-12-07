import rootReducer from "../reducers/topMenu";
import {createStore} from "redux";

const store = createStore(rootReducer);
export default store