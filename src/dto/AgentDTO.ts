import { Agent } from "orm/entities/Agent";

export class AgentDTO {
  id: number;
  first_name: string;
  second_name: string;
  patronymic: string;
  telephone: string;
  email: string;
  salary: string;

  constructor(agent: Agent) {
    this.id = agent.id;
    this.first_name = agent.first_name;
    this.second_name = agent.second_name;
    this.patronymic = agent.patronymic;
    this.telephone = agent.telephone;
    this.email = agent.email;
    this.salary = agent.salary;
  }

  static fromMany(agents: Agent[]): AgentDTO[] {
    return agents.map((agent) => new AgentDTO(agent));
  }
}