"use client";
import {
  Button,
  Card,
  Container,
  Flex,
  Grid,
  Group,
  Image,
  Text,
} from "@mantine/core";
import useSWR from "swr";
import Dashboard_Nav from "./Nav/Dashboard_Nav";

const fetcher = (...args) => fetch(...args).then((res) => res.json());

export default function Home() {
  const { data, error, isLoading } = useSWR(
    "https://lesson-bot-node.onrender.com/api/products",
    fetcher
  );

  console.log(data);

  if (error) return <Container>Failed to load</Container>;
  if (isLoading) return <Container mt={"md"}>Yuklanmoqda...</Container>;

  return (
    <>
      <Dashboard_Nav />
      <Container size="xl" py="md">
        <Grid>
          {data.map((item) => {
            return (
              <Grid.Col key={item._id} span={{ base: 6, md: 6, lg: 3 }}>
                <Card shadow="xs" padding="xs" radius="sm" withBorder>
                  <Card.Section>
                    <Image src={item.image} h={160} fit="cover" />
                  </Card.Section>

                  <Group justify="space-between" mt="md" mb="xs">
                    <Text fw={500}>{item.name}</Text>
                  </Group>
                  <Text size="sm" fw={"bold"}>
                    {item.price}So'm
                  </Text>

                  <Flex gap={"md"}>
                    <Button color="red" fullWidth mt="xs" radius="md">
                      Remode
                    </Button>

                    <Button color="green" fullWidth mt="xs" radius="md">
                      Add
                    </Button>
                  </Flex>
                </Card>
              </Grid.Col>
            );
          })}
        </Grid>
      </Container>
    </>
  );
}
