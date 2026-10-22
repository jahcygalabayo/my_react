import './App.css';
import Card from './component/UI/Card';
import Counter from './component/UI/Counter';
import Form from './component/UI/Form';
import List from './component/UI/List';
import Button from './component/Button'; // Pansinin na nasa tamang folder ito base sa iyong screenshot

function App() {
  return (
    <>
      <Card
        name="PJ"
        description="This is me"
      />
      <Card
        name="Jahcy"
        description="This is my friend"
      />
      <Counter />
      <Form />
      <List />
      <Button />
    </>
  );
}

export default App;