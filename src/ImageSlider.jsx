import { useState } from 'react'

const Button = ({ handleClick }) => {
    return (
        <button 
            className="w-5 h-5 bg-black rounded-full cursor-pointer"
            onClick={handleClick}
        >

        </button>
    )
}

const Display = ({ src, alt }) => {
    return (
        <div 
            className="grow bg-black h-full w-full rounded-2xl flex justify-center items-center overflow-hidden"
        >
            <img
                className='w-full h-full object-cover transition-opacity duration-500 ease-in-out'
                src={src}
                alt={alt}
            />
        </div>
    )
}

const ImageSlider = ({ slides }) => {

    const [ currentIndex, setCurrentIndex ] = useState(0)

    console.log('current index: ', currentIndex)
    

    const handlePrevious = () => {

        const isFirstIndex = currentIndex === 0
        const newIndex = isFirstIndex 
                            ? slides.length - 1
                            : currentIndex - 1

        setCurrentIndex(newIndex)
     
    }

    const handleNext = () => {

        const isLastIndex = currentIndex === slides.length - 1
        const newIndex = isLastIndex
                            ? 0
                            : currentIndex + 1

        setCurrentIndex(newIndex)

    }

    return  (
        <>
            <div className="w-full h-full flex items-center justify-center space-x-10">
                <Button handleClick={handlePrevious}/>
                <Display
                    key={currentIndex}
                    src={slides[currentIndex].src}
                    alt={slides[currentIndex].alt}
                />
                <Button handleClick={handleNext}/>
            </div>
        </>
    )
}

export default ImageSlider