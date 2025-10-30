import {Component} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import {RiCloseLine} from 'react-icons/ri'
import './App.css'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class App extends Component {
  state = {
    score: '0',
    showResult: false,
    userChoice: '',
    opponentChoice: '',
    result: '',
  }

  getOpponentChoice = () => {
    const randomIndex = Math.floor(Math.random() * choicesList.length)
    return choicesList[randomIndex]
  }

  determineResult = (user, opponent) => {
    if (user.id === opponent.id) return 'IT IS DRAW'
    if (
      (user.id === 'ROCK' && opponent.id === 'SCISSORS') ||
      (user.id === 'SCISSORS' && opponent.id === 'PAPER') ||
      (user.id === 'PAPER' && opponent.id === 'ROCK')
    )
      return 'YOU WON'
    return 'YOU LOSE'
  }

  onPlay = userChoice => {
    const opponentChoice = this.getOpponentChoice()
    const result = this.determineResult(userChoice, opponentChoice)

    this.setState(prevState => {
      let newScore = parseInt(prevState.score)
      if (result === 'YOU WON') newScore += 1
      else if (result === 'YOU LOSE') newScore -= 1

      return {
        score: newScore.toString(),
        showResult: true,
        userChoice,
        opponentChoice,
        result,
      }
    })
  }

  onPlayAgain = () => this.setState({showResult: false})

  renderGame = () => (
    <div className="playdivision">
      {choicesList.map(each => (
        <button
          key={each.id}
          className="choiceButton"
          data-testid={
            each.id === 'ROCK'
              ? 'rockButton'
              : each.id === 'SCISSORS'
              ? 'scissorsButton'
              : 'paperButton'
          }
          type="button"
          onClick={() => this.onPlay(each)}
        >
          <img src={each.imageUrl} alt={each.id} className="choiceImg" />
        </button>
      ))}
    </div>
  )

  renderResultView = () => {
    const {userChoice, opponentChoice, result} = this.state
    return (
      <div className="resultContainer">
        <div className="resultChoices">
          <div>
            <h3>You</h3>
            <img
              src={userChoice.imageUrl}
              alt="your choice"
              className="resultImg"
            />
          </div>
          <div>
            <h3>Opponent</h3>
            <img
              src={opponentChoice.imageUrl}
              alt="opponent choice"
              className="resultImg"
            />
          </div>
        </div>
        <p className="resultText">{result}</p>
        <button
          type="button"
          className="playAgainBtn"
          onClick={this.onPlayAgain}
        >
          Play Again
        </button>
      </div>
    )
  }

  render() {
    const {score, showResult} = this.state
    return (
      <div className="appContainer">
        <div className="header">
          <h1>Rock Paper Scissors</h1>
          <div className="scoreBox">
            <p>Score</p>
            <p className="score-value">{score}</p>
          </div>
        </div>

        {showResult ? this.renderResultView() : this.renderGame()}

        <div className="popup-container">
          <Popup
            modal
            trigger={
              <button className="trigger-button" type="button">
                Rules
              </button>
            }
          >
            {close => (
              <div className="popup-content">
                <button
                  type="button"
                  className="close-button"
                  onClick={() => close()}
                >
                  <RiCloseLine />
                </button>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                  className="rules-img"
                />
              </div>
            )}
          </Popup>
        </div>
      </div>
    )
  }
}

export default App
