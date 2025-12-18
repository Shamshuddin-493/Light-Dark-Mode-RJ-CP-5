// Write your code here
import {Component} from 'react'

import './index.css'

class LightDarkMode extends Component {
  state = {modeShift: true}

  modeHandler = () => {
    this.setState(prevState => ({modeShift: !prevState.modeShift}))
  }

  render() {
    const {modeShift} = this.state
    const modeclass = modeShift ? 'dark-mode' : 'light-mode'
    const textcolor = modeShift ? 'Light Mode' : 'Dark Mode'
    return (
      <div className={`mode ${modeclass}`}>
        <h1>click to Change Mode</h1>
        <button onClick={this.modeHandler} type="button">
          {textcolor}
        </button>
      </div>
    )
  }
}
export default LightDarkMode

// Test Case 1: Page should initially consist of HTML button element with text content as "Light Mode"
// ↳ TestingLibraryElementError: Unable to find an accessible element with the role "button" and name `/Light Mode/i`

// Test Case 3: When the app is in Dark mode and the Light Mode button is clicked, then its text content should change to "Dark Mode"
// ↳ TestingLibraryElementError: Unable to find an accessible element with the role "button" and name `/Light Mode/i`

// Test Case 4: When the app is in Light mode and the Dark Mode button is clicked, then its text content should change to "Light Mode"
// ↳ TestingLibraryElementError: Unable to find an accessible element with the role "button" and name `/Light Mode/i`
