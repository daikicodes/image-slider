import ImageSlider from "./ImageSlider"

const App = () => {

    const slides = [
        { 
            src:"/images/rome.jpg",
            alt:"rome"
        },
        { 
            src:"/images/milan.jpg",
            alt:"milan"
        },
        { 
            src:"/images/florence.jpg",
            alt:"florence"
        },

    ]

    return (
        <div 
            className="h-screen w-full p-10 bg-white"
        >
            <ImageSlider slides={slides} />
        </div>
    )
}

export default App