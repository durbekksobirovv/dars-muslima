"use client";
import { Container, Flex, Grid, Paper, Text } from "@mantine/core";
import Link from "next/link";


function page() {
  const data = [
    {
      id: 1,
      label: "20-ta",
      url: "/",
    },
    {
      id: 2,
      label: "40-ta",
      url: "/",
    },
    {
      id: 3,
      label: "60-ta",
      url: "/",
    },
    {
      id: 4,
      label: "80-ta",
      url: "/",
    },
    {
      id: 5,
      label: "100-ta",
      url: "/",
    },

  ];


  return (
    <>
      <Text bg={"rgba(92, 89, 89, 1)"} p={"sm"} size="xl" ta={"center"} color="white">
        Sozlamali testlar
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
                <Link href={"/setting_exam/1"}>
              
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

