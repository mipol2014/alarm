let armed = false

input.onButtonPressed(Button.A, function () {
    armed = true
    basic.showIcon(IconNames.Yes) // zamknute
})

input.onButtonPressed(Button.B, function () {
    armed = false
    basic.showIcon(IconNames.No) // odomknute
})

basic.forever(function () {
    if (armed && input.isGesture(Gesture.Shake)) {
        for (let i = 0; i < 5; i++) {
            basic.showString("ALERT")
            basic.clearScreen()
            basic.pause(200)
        }
    }
})

