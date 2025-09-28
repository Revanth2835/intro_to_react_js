const rootElement = document.getElementById('root')

const fullName = user => user.firstname + ' ' + user.secondName
const user = {firstname: 'Revanth ', secondName: 'Kumar'}
const className = 'greeting'

const element = (
  <div>
    <h1 className={className}>Hello {fullName(user)}!</h1>
    <p>You are learning React Js</p>
  </div>
)

ReactDOM.render(element, rootElement)
