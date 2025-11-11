"use client";
import { Container, Flex, Grid, Paper, Text } from "@mantine/core";
import Link from "next/link";


function page() {
  const data = [
    {
      id: 1,
      label: "Umumiy Qoidalar",
      url: "/",
    },
    {
      id: 2,
      label: "Haydovchilarni umumiy qoidasi",
      url: "/",
    },
    {
      id: 3,
      label: "Piyodagilani umumiy vazifasi",
      url: "/",
    },
    {
      id: 4,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 5,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 6,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 7,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 8,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 9,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 10,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 11,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 12,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 13,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 14,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 15,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 16,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 17,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 18,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 19,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
    {
      id: 20,
      label: "Ogohlantiruvi belgilar",
      url: "/",
    },
  ];


  return (
    <>
      <Text bg={"rgba(92, 89, 89, 1)"} p={"sm"} size="xl" ta={"center"} color="white">
        Mavzular bo'yicha testlar
      </Text>
      <Container mt={"xl"} size={"xxl"}>
        <Grid mt={"xl"} ml={"250px"}>
          {data.map((datas) => {
            return (
              <Grid.Col
                key={datas.id}
                mr={"sm"}
                mt={"xl"}
                span={{ base: 12, md: 6, lg: 2.5 }}
              >
                <Link href={"/savol/2"}>
                  <Paper
                    py={"50px"}
                    ta={"center"}
                    w={"2xl"}
                    bg={"rgba(61, 60, 60, 1)"}
                    radius={"md"}
                  >
                    <Text size="xl" color="white">
                      {datas.label}
                    </Text>
                  </Paper>
                </Link>
              </Grid.Col>
            );
          })}
        </Grid>
      </Container>
    </>
  );
}


export default page;

