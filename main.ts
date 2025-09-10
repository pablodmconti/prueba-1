input.onButtonPressed(Button.A, function () {
    basic.showNumber(13)
    basic.pause(2000)
    basic.showIcon(IconNames.Heart)
    basic.pause(2000)
    basic.showArrow(ArrowNames.South)
})
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(0, 10))
    basic.pause(2000)
    if (randint(0, 10) >= 3) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
input.onButtonPressed(Button.AB, function () {
    basic.showLeds(`
        # . . . #
        # # . # #
        # . # . #
        # . . . #
        # . . . #
        `)
    music.play(music.stringPlayable("C5 B A G G A B C5 ", 120), music.PlaybackMode.UntilDone)
    for (let index = 0; index < 5; index++) {
        basic.showIcon(IconNames.Heart)
        basic.pause(1000)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
    basic.pause(2000)
    basic.showNumber(input.lightLevel())
    basic.pause(2000)
    basic.showNumber(input.compassHeading())
})
