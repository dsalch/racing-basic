/**
 * This project follows a black line using line sensors. 
 * 
 * Use variables for setting parameters and changing easily
 */
basic.showIcon(IconNames.Fabulous)
music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
basic.forever(function () {
    if (mbit_Robot.Line_Sensor(mbit_Robot.enPos.LeftState, mbit_Robot.enLineState.Black)) {
        mbit_Robot.CarCtrlSpeed2(mbit_Robot.CarState.Car_Left, 0, 70)
    } else if (mbit_Robot.Line_Sensor(mbit_Robot.enPos.RightState, mbit_Robot.enLineState.Black)) {
        mbit_Robot.CarCtrlSpeed2(mbit_Robot.CarState.Car_Right, 70, 0)
    } else {
        mbit_Robot.CarCtrlSpeed2(mbit_Robot.CarState.Car_Run, 45, 45)
    }
})
