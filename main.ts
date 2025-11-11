let Mode = 0
basic.forever(function () {
    if (Mode == JoyCar.sonar()) {
        JoyCar.light(ToggleSwitch.On)
    }
})
