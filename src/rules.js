export const rules = [
    {
        no: 1,
        cm1: "M",
        cm2: "M",
        direction: "AB",
        condition: "SA and (MB + 2) <= 3 and MA >= 2 and (MA-2 >= CA or MA-2 == 0) and (MB+2 >= CB or MB+2 == 0)"
    },
    {
        no: 2,
        cm1: "M",
        cm2: "C",
        direction: "AB",
        condition: "SA and (MB + 1) <= 3 and (CB + 1) <= 3 and MA >= 1 and CA >= 1 and (MA-1 >= CA-1 or MA-1 == 0) and (MB+1 >= CB+1 or MB+1 == 0)"
    },
    {
        no: 3,
        cm1: "M",
        cm2: "0",
        direction: "AB",
        condition: "SA and (MB + 1) <= 3 and MA >= 1 and (MA-1 >= CA or MA-1 == 0) and (MB+1 >= CB or MB+1 == 0)"
    },
    {
        no: 4,
        cm1: "C",
        cm2: "C",
        direction: "AB",
        condition: "SA and (CB + 2) <= 3 and CA >= 2 and (MA >= CA-2 or MA == 0) and (MB >= CB+2 or MB == 0)"
    },
    {
        no: 5,
        cm1: "C",
        cm2: "0",
        direction: "AB",
        condition: "SA and (CB + 1) <= 3 and CA >= 1 and (MA >= CA-1 or MA == 0) and (MB >= CB+1 or MB == 0)"
    },
    {
        no: 6,
        cm1: "M",
        cm2: "M",
        direction: "BA",
        condition: "not SA and (MA + 2) <= 3 and MB >= 2 and (MB-2 >= CB or MB-2 == 0) and (MA+2 >= CA or MA+2 == 0)"
    },
    {
        no: 7,
        cm1: "M",
        cm2: "C",
        direction: "BA",
        condition: "not SA and (MA + 1) <= 3 and (CA + 1) <= 3 and MB >= 1 and CB >= 1 and (MB-1 >= CB-1 or MB-1 == 0) and (MA+1 >= CA+1 or MA+1 == 0)"
    },
    {
        no: 8,
        cm1: "M",
        cm2: "0",
        direction: "BA",
        condition: "not SA and (MB + 1) <= 3 and MB >= 1 and (MB-1 >= CB or MB-1 == 0) and (MA+1 >= CA or MA+1 == 0)"
    },
    {
        no: 9,
        cm1: "C",
        cm2: "C",
        direction: "BA",
        condition: "not SA and (CA + 2) <= 3 and CB >= 2 and (MB >= CB-2 or MB == 0) and (MA >= CA+2 or MA == 0)"
    },
    {
        no: 10,
        cm1: "C",
        cm2: "0",
        direction: "BA",
        condition: "not SA and (CA + 1) <= 3  and CB >= 1 and (MB >= CB-1 or MB == 0) and (MA >= CA+1 or MA == 0)"
    }
];