import test from './library/ava-vitest.js'
import { timestamp } from '../src/Timestamp'

test(
  'timestamp copy',
  t => {
    const stamp = timestamp('2022/08/09 01:02:03')
    const copy  = stamp.copy()
    t.is( copy.parts.year, 2022 )
    t.is( copy.parts.month, 8 )
    t.is( copy.parts.day, 9 )
    t.is( copy.parts.hours, 1 )
    t.is( copy.parts.minutes, 2 )
    t.is( copy.parts.seconds, 3 )
  }
)
test(
  'adjusting a copy does not change the original',
  t => {
    const stamp = timestamp('2022/08/09 01:02:03')
    const copy  = stamp.copy().adjust({ days: 1, seconds: -3 })
    t.is( copy.stamp(), '2022-08-10 01:02:00' )
    t.is( stamp.stamp(), '2022-08-09 01:02:03' )
  }
)

test(
  'a copy has the same options',
  t => {
    const stamp = timestamp('2022/08/09 01:02:03', { dateJoint: '/' })
    t.is( stamp.copy().date(), '2022/08/09' )
  }
)

test(
  'a timestamp made from parts does not share them',
  t => {
    const parts = { year: 2022, month: 8, day: 9, hours: 1, minutes: 2, seconds: 3 }
    timestamp(parts).adjust({ days: 1 })
    t.is( parts.day, 9 )
  }
)
