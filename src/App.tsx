import "./App.css";
import ExpandableText from "./components/ExpandableText";
import TodoContainer from "./components/TodoContainer";

export const shortText = "what happened to virgil";
export const longText =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Autem, distinctio. Laborum quasi magni reiciendis labore sequi dignissimos alias ratione dolore exercitationem sed, maxime, error asperiores vel illo laboriosam consectetur autem suscipit. Optio cumque ipsum enim animi, dolorum numquam architecto fuga error quidem, debitis possimus dicta. Et, dolorum quaerat voluptatum a minus placeat quae culpa sit quod nobis optio ipsum, cum expedita consectetur excepturi. Autem quidem laudantium odit eius distinctio ducimus necessitatibus ipsum asperiores alias quisquam odio, voluptas earum accusantium iure! Sit, non aliquam? Labore molestiae soluta quia esse, delectus sunt harum. Eveniet iste ratione debitis, assumenda dicta officia eius impedit?";

function App() {
  return (
    <div className="flex flex-col gap-y-10">
      <ExpandableText text={longText} />
      <TodoContainer />
    </div>
  );
}

export default App;
