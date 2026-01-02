interface Props {
  name: string;
  handleClick: (name: string) => void;
}

function Tab(props: Props) {
  const { name, handleClick } = props;

  return <button onClick={() => handleClick(name)}> {name} </button>;
}

export default Tab;
