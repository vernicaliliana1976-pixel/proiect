input.onButtonPressed(Button.A, function () {
    if (input.temperature() > 30) {
        basic.showString("hot")
    } else {
        if (input.temperature() < 10) {
            basic.showString("cold")
            basic.showNumber(input.temperature())
        }
    }
})
