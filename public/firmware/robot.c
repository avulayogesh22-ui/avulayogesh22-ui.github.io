// Host-side controller example. Motor drivers and board validation are separate.
#include <stdbool.h>
#include <stdint.h>

typedef enum { STOP, LEFT, RIGHT, FORWARD } Motion;
enum { STOP_CM = 15, LIMIT_CM = 80, TIMEOUT_MS = 250 };
typedef struct {
    uint32_t sampled_ms;
    uint16_t cm;
    bool left, right, valid;
} Sample;

Motion follow(uint16_t cm, bool left, bool right) {
    if (cm <= STOP_CM || cm > LIMIT_CM) return STOP;
    if (left && right) return FORWARD;
    if (left) return LEFT;
    if (right) return RIGHT;
    return STOP;
}

// Poll from the main loop. Invalidate expired samples until a fresh reading.
// Unsigned subtraction handles a tick wrap between sample and poll.
Motion poll_motion(Sample *s, uint32_t now_ms) {
    if (!s || !s->valid) return STOP;
    if ((uint32_t)(now_ms - s->sampled_ms) >= TIMEOUT_MS) {
        s->valid = false;
        return STOP;
    }
    return follow(s->cm, s->left, s->right);
}

#ifdef TEST
#include <assert.h>
int main(void) {
    const Motion expected[] = { STOP, LEFT, RIGHT, FORWARD };
    for (unsigned cm = 0; cm <= 100; ++cm)
        for (unsigned bits = 0; bits < 4; ++bits) {
            Motion want = (cm >= 16 && cm <= 80) ? expected[bits] : STOP;
            assert(follow(cm, bits & 1, bits & 2) == want);
        }
    Sample s = {UINT32_MAX - 99, 35, true, true, true};
    assert(poll_motion(&s, 149) == FORWARD); // age 249 ms
    assert(poll_motion(&s, 150) == STOP);
    assert(!s.valid);
    assert(poll_motion(&s, 151) == STOP);
    assert(poll_motion(0, 0) == STOP);
    return 0;
}
#endif
