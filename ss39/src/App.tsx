import { Component } from "react";
import Ex01 from "./component/Ex1";
import Ex2 from "./component/Ex2";
import Ex03 from "./component/Ex03";

export default class App extends Component {
  render() {
    return (
      <div>
        <Ex01 />
        <Ex2 />
        <Ex03 />
      </div>
    );
  }
}
