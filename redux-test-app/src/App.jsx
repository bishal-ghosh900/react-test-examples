import { Provider } from "react-redux";
import "./App.css";
import Counter from "./components/Counter";
import store from "./store/index";

function App() {
  console.log('pressing in APP')
  return (
    <>
      <Provider store={store}>
        <Counter />
      </Provider>
    </>
  );
}

export default App;
