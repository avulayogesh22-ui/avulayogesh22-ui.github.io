/*
 * Project Name : Human Following Robot
 * Author       : Yogesh
 *
 * Description:
 * This project uses ultrasonic and infrared sensors
 * to identify the position and distance of a target.
 * Based on sensor readings, the robot determines
 * whether to move forward, turn left, turn right
 * or stop.
 *
 * Components:
 * Arduino Nano, Ultrasonic Sensor, IR Sensors,
 * DC Motors, Motor Driver and Servo Motor.
 *
 * Implementation:
 * Standalone C simulation of robot control logic.
 */

#include <stdio.h>

#define MIN_DISTANCE 15
#define MAX_DISTANCE 80
#define MOTOR_SPEED 150

// Control robot movement
void robotControl(int distance, int leftIR, int rightIR)
{
    // Stop when target is outside the operating range
    if (distance <= MIN_DISTANCE || distance > MAX_DISTANCE)
    {
        printf("Robot Stopped\n");
        printf("Motor M1: OFF\n");
        printf("Motor M2: OFF\n");
    }

    // Move forward
    else if (leftIR == 1 && rightIR == 1)
    {
        printf("Moving Forward\n");
        printf("Motor M1: Forward\n");
        printf("Motor M2: Forward\n");
        printf("Motor Speed: %d\n", MOTOR_SPEED);
        printf("Servo Angle: 90 degrees\n");
    }

    // Turn left
    else if (leftIR == 1 && rightIR == 0)
    {
        printf("Turning Left\n");
        printf("Motor M1: Backward\n");
        printf("Motor M2: Forward\n");
        printf("Motor Speed: %d\n", MOTOR_SPEED);
        printf("Servo Angle: 180 degrees\n");
    }

    // Turn right
    else if (leftIR == 0 && rightIR == 1)
    {
        printf("Turning Right\n");
        printf("Motor M1: Forward\n");
        printf("Motor M2: Backward\n");
        printf("Motor Speed: %d\n", MOTOR_SPEED);
        printf("Servo Angle: 0 degrees\n");
    }

    // Stop when no target is detected
    else
    {
        printf("Target Not Detected\n");
        printf("Robot Stopped\n");
    }
}

int main(void)
{
    int distance;
    int leftIR;
    int rightIR;

    printf("Enter distance in cm: ");

    if (scanf("%d", &distance) != 1)
        return 1;

    printf("Enter Left IR and Right IR values: ");

    if (scanf("%d %d", &leftIR, &rightIR) != 2)
        return 1;

    if (distance < 0 ||
        leftIR < 0 || leftIR > 1 ||
        rightIR < 0 || rightIR > 1)
    {
        printf("Invalid Sensor Input\n");
        return 1;
    }

    robotControl(distance, leftIR, rightIR);

    return 0;
}
