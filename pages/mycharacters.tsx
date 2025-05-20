import MyCharactersComponent from "../app/components/MyCharacters";
import DefaultLayout from "../app/components/layouts/DefaultLayout";

const MyCharacters = () => {
  return (
    <DefaultLayout title="My Characters" description="My Characters" bHeaderAlwaysOnTop>
      <div className="w-full text-center dark:text-[#d72e33] h-full flex items-center justify-center">
        <MyCharactersComponent />
      </div>
    </DefaultLayout>
  );
};

export default MyCharacters;
